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
		"content": `<style>.befba5b3m {
  fill: var(--svg-color--ff3621, #ff3621);
  d: path("M12.64 13.62v.57l8.63 4.87l7.7-4.36v1.76l-7.7 4.38l-8.2-4.66l-.43.25v3.36l8.63 4.86l7.7-4.33v1.74l-7.7 4.38l-8.2-4.66l-.43.24v.58l8.63 4.85l8.63-4.85v-3.38l-.44-.24l-8.19 4.66l-7.7-4.38v-1.74l7.7 4.34L29.9 17v-3.32l-.44-.24l-8.19 4.65l-7.31-4.15l7.31-4.13l6.02 3.4l.53-.3v-.46l-6.55-3.7Z");
}

.kxxf8gb-b {
  fill: var(--svg-color--8c3c31, #8c3c31);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.x8obdhbve {
  fill: var(--svg-color--8c3c31, #8c3c31);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="kxxf8gb-b"/><path class="x8obdhbve"/><path class="befba5b3m"/>`,
		"fallback": "vscode-icons:folder-type-databricks-opened",
	});
}

export default Component;
