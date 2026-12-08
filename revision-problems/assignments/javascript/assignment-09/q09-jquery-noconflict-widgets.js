// jQuery 1.x controls carousel/widgets; jQuery 3.x controls modal/tooltips.
"use strict";
const jqV2=window.jQuery.noConflict(true);
const jqV1=window.jQueryVersionOne;
jqV1(function($){const slides=$('#carousel .slide');let index=0;window.setInterval(function(){slides.eq(index).prop('hidden',true);index=(index+1)%slides.length;slides.eq(index).prop('hidden',false);$('#carousel-status').text('Slide '+(index+1)+' of '+slides.length);},3000);$('.widget').on('click',function(){$(this).addClass('active').siblings('.widget').removeClass('active');});});
jqV2(function($){const modal=$('#notification-modal');$('#open-modal').on('click',function(){modal.css('display','flex');});$('#close-modal').on('click',function(){modal.hide();});modal.on('click',function(e){if(e.target===this)modal.hide();});$('.tooltip-target').on('mouseenter',function(){$(this).attr('title',$(this).data('tooltip'));});});
