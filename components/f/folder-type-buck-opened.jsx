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
		"content": `<style>.cz43chqja {
  d: path("M14.85 11.62h-1.52v4.31l1.85 1.86h-2.23l-2.43-2.44v-3.73H8.9v4.42l3.31 3.31h4.46l1.6 1.6h-4.28l3.61 3.71l-5.28 5.24h2.08l5.28-5.32l-2.01-2h10.67v.67L23.73 26l-3.87 3.9h2.2l2.64-2.68l5.2-3.12v-3.15h-4.91l-1.67-1.68l1.9-1.89v-4.24h-1.58v3.53l-1.55 1.53l-1.37-1.44v-3.62h-1.49v4.31l3.48 3.5h-2.12l-5.74-5.69z");
}

.d12_33b3n {
  fill: var(--svg-color--c0c8d8, #c0c8d8);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.lb7ubkbqz {
  d: path("M22.91 23.55h-2.08l1 1.07z");
}

.m4ic5cv7m {
  fill: var(--svg-color--c0c8d8, #c0c8d8);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.uuq3uiced {
  fill: var(--svg-color--4a69a5, #4a69a5);
}
</style><path class="m4ic5cv7m"/><path class="d12_33b3n"/><g class="uuq3uiced"><path class="cz43chqja"/><path class="lb7ubkbqz"/></g>`,
		"fallback": "vscode-icons:folder-type-buck-opened",
	});
}

export default Component;
