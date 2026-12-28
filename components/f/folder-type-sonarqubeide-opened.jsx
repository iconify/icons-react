import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.iql9k6bst {
  fill: var(--svg-color--aac5e3, #aac5e3);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.ir3jg2btw {
  fill: var(--svg-color--aac5e3, #aac5e3);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ysewb3tjf {
  fill: var(--svg-color--126ed3, #126ed3);
  d: path("M29.98 21.1a.62.62 0 0 1-1 .51a4 4 0 0 1-.96-1.3c-.32-.6-.54-.95-.82-.95s-.5.35-.82.95c-.36.69-.87 1.64-1.95 1.64s-1.6-.95-1.96-1.64c-.32-.6-.53-.95-.82-.95s-.5.35-.81.95c-.37.69-.88 1.64-1.96 1.64s-1.6-.95-1.95-1.64c-.33-.6-.53-.95-.83-.95s-.5.35-.81.95c-.37.69-.88 1.64-1.96 1.64s-1.6-.95-1.96-1.64a3 3 0 0 0-.57-.86a.6.6 0 0 1-.24-.45v-.1a.62.62 0 0 1 1-.5a4 4 0 0 1 .95 1.3c.32.59.53.95.82.95s.5-.36.8-.96c.37-.69.88-1.63 1.97-1.63s1.59.94 1.95 1.64c.33.59.53.95.83.95s.5-.36.8-.96c.37-.69.88-1.63 1.96-1.63s1.6.94 1.96 1.64c.32.59.53.95.82.95s.5-.36.81-.96c.37-.69.88-1.63 1.97-1.63s1.58.94 1.95 1.64a3 3 0 0 0 .58.86q.22.16.24.45v.1zM20.44 30a10 10 0 0 1-6.36-2.29a.65.65 0 0 1 .84-1a8.6 8.6 0 0 0 5.76 1.99a8.6 8.6 0 0 0 5.65-2.29a.64.64 0 0 1 .89 0c.27.26.27.7 0 .95a10 10 0 0 1-6.5 2.63zm-6.76-16.42a.64.64 0 0 1 0-.95c1.83-1.69 4.16-2.56 6.5-2.62s4.72.68 6.62 2.27a.65.65 0 1 1-.82 1a8.7 8.7 0 0 0-11.41.3a.64.64 0 0 1-.89 0");
}
</style><path class="iql9k6bst"/><path class="ir3jg2btw"/><path class="ysewb3tjf"/>`,
		"fallback": "vscode-icons:folder-type-sonarqubeide-opened",
	});
}

export default Component;
