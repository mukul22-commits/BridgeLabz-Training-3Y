// Dynamic subscriptions: direct .on() bindings and explicit .off() removal.
"use strict";
function topicClickHandler(){$(this).toggleClass('selected-topic');}
function bindTopic(topic){topic.on('click',topicClickHandler);}
$('#topics .topic').each(function(){bindTopic($(this));});
function success(message){$('#status').remove();$('<p>',{id:'status',role:'status',text:message}).appendTo('main');}
$('#subscribe').on('click',function(){$('#topics .topic.selected-topic').addClass('subscribed');success('Notifications enabled for selected topics.');});
$('#unsubscribe').on('click',function(){$('#topics .topic.selected-topic').removeClass('subscribed');success('Notifications disabled for selected topics.');});
let topicCount=5;$('#add-topic').on('click',function(){topicCount++;const topic=$('<button>',{type:'button',class:'topic',text:'New topic '+topicCount});$('#topics').append(topic);bindTopic(topic);success('New subscription topic added.');});
$('#remove-topic').on('click',function(){const selected=$('#topics .topic.selected-topic').first();if(!selected.length){success('Select a topic to remove first.');return;}selected.off('click',topicClickHandler).remove();success('Selected topic removed and its click handler detached with .off().');});
