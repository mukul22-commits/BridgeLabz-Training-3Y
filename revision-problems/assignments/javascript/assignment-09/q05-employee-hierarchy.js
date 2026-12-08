// Team directory using .next(), .children(), .parent() and .find().
"use strict";
$('.manager').on('click',function(){$(this).closest('.department').find('.employee').toggleClass('highlight');});
$('.employee').on('mouseenter',function(){$(this).next('.contact').stop(true,true).slideDown();}).on('mouseleave',function(){$(this).next('.contact').stop(true,true).slideUp();});
$('.department').on('click',function(e){if($(e.target).closest('button,.employee,.contact').length)return;$(this).children('.team').find('.member').toggleClass('department-highlight');});
$('#random-employee').on('click',function(){const all=$('.employee');const chosen=all.eq(Math.floor(Math.random()*all.length));chosen.parent().siblings('.member').toggleClass('highlight');chosen.addClass('highlight');});
$('#toggle-team').on('click',function(){$('.department').each(function(){$(this).parent().find('.team').toggleClass('team-hidden');});$(this).text($(this).text()==='Collapse team'?'Expand team':'Collapse team');});
