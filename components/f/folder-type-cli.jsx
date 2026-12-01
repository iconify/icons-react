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
		"content": `<style>.oupsbk0lb {
  d: path("M9.4 13.4v16h20v-16Zm19.04 15.1h-18.1V14.3h18.12v14.2Zm-15.58-5.07l.68.62l3.86-3.45l-3.92-3.48l-.68.6l3.24 2.88Zm4.54 1.03h6v.7h-6Z");
}

.sct5u5bus {
  fill: var(--svg-color--686868, #686868);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.wos7kjubk {
  fill: var(--svg-color--d9b400, #d9b400);
  d: path("M29.9 12.9v17h-21v-17Z");
}
</style><path class="sct5u5bus"/><path class="wos7kjubk"/><path class="oupsbk0lb"/>`,
		"fallback": "vscode-icons:folder-type-cli",
	});
}

export default Component;
