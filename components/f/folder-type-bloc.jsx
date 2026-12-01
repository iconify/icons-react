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
		"content": `<style>.dk71djb9h {
  fill: var(--svg-color--0084c1, #0084c1);
  d: path("m14.52 15.97l6.8 3.93l6.81-3.93l-6.8-3.93z");
}

.jdmfvpbow {
  fill: var(--svg-color--55a3bf, #55a3bf);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.kb8zv5bfi {
  d: path("m29.9 24.9l-8.57 5l-8.57-5v-10l8.57-5l8.57 5z");
}

.l_gvvvbef {
  fill: var(--svg-color--00d3b9, #00d3b9);
  d: path("M21.33 27.76V19.9l6.8-3.93v7.86z");
}

.t4_tv4blw {
  fill: var(--svg-color--82eddf, #82eddf);
  d: path("M14.52 15.97v7.86l6.8 3.93V19.9z");
}
</style><path class="jdmfvpbow"/><path class="kb8zv5bfi"/><path class="dk71djb9h"/><path class="t4_tv4blw"/><path class="l_gvvvbef"/>`,
		"fallback": "vscode-icons:folder-type-bloc",
	});
}

export default Component;
