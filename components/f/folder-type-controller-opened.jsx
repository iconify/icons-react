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
		"content": `<style>.a4820bhan {
  fill: var(--svg-color--dbc27b, #dbc27b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.enlqauu1t {
  fill: var(--svg-color--f7b61a, #f7b61a);
  d: path("M18.14 15.16a.7.7 0 0 1 .42-.59a1 1 0 0 1 .4-.04h1.94a.7.7 0 0 1 .58.36a1 1 0 0 1 .07.53v8.02a.66.66 0 0 1-.65.67h-1.94a1 1 0 0 1-.45-.07a.7.7 0 0 1-.38-.56zm1.31.69v6.97h.8v-6.97z");
}

.ljqkl3bre {
  fill: var(--svg-color--014798, #014798);
  d: path("M10.59 10.47a9 9 0 0 1 1.32.06a3.6 3.6 0 0 1 2.99 3.5a2.3 2.3 0 0 0 2.18 2.32h1.05v1.3a8 8 0 0 1-1.82-.1a3.6 3.6 0 0 1-2.71-3.41a2.4 2.4 0 0 0-.33-1.25a2.3 2.3 0 0 0-1.46-1.05a6 6 0 0 0-1.2-.06a2.4 2.4 0 0 0-.02-1.3m16.22 6.38a.66.66 0 0 1 .91.02q1 .98 1.97 1.97a.66.66 0 0 1 .03.93l-2 1.99a.65.65 0 0 1-.94-.9q.43-.45.88-.88l-6.1-.01v-1.3q3.05-.02 6.1 0l-.88-.9a.65.65 0 0 1 .03-.92m-16.22 1.8h7.54v1.3H10.6a2.4 2.4 0 0 0 0-1.3m5.96 2.38a11 11 0 0 1 1.57-.06v1.3c-.4.02-.8-.01-1.2.03a2.3 2.3 0 0 0-1.8 1.28a2.5 2.5 0 0 0-.23 1.08a3.6 3.6 0 0 1-3.3 3.49l-1 .01a2.4 2.4 0 0 0 0-1.3a5 5 0 0 0 1.45-.13a2.3 2.3 0 0 0 1.55-2.11a3.6 3.6 0 0 1 .68-2.15a3.6 3.6 0 0 1 2.28-1.44");
}

.ruzxvucgr {
  fill: var(--svg-color--509ff7, #509ff7);
  d: path("M6.34 10.06a2.32 2.32 0 0 1 4.25.41a2.4 2.4 0 0 1 .01 1.31a2.31 2.31 0 1 1-4.26-1.72m1.9.1a1 1 0 0 0-.6 1.66a1 1 0 0 0 1.51-1.32a1 1 0 0 0-.92-.34ZM6.4 18.1a2.31 2.31 0 0 1 4.18.56a2.4 2.4 0 0 1 0 1.3a2.31 2.31 0 1 1-4.18-1.87m1.73.25a1 1 0 1 0 1 .32a1 1 0 0 0-1-.32m-1.81 8.1a2.31 2.31 0 0 1 4.26.42a2.4 2.4 0 0 1 0 1.31a2.31 2.31 0 1 1-4.26-1.72m1.83.1a1 1 0 1 0 .86.2a1 1 0 0 0-.86-.2");
}

.woi6rz1im {
  fill: var(--svg-color--dbc27b, #dbc27b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="woi6rz1im"/><path class="a4820bhan"/><path class="ruzxvucgr"/><path class="ljqkl3bre"/><path class="enlqauu1t"/>`,
		"fallback": "vscode-icons:folder-type-controller-opened",
	});
}

export default Component;
