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
		"content": `<style>.fz_4iyxbo {
  fill: var(--svg-color--9b9b9b, #9b9b9b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.nq599h9lk {
  fill: var(--svg-color--9b9b9b, #9b9b9b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.oupsbk0lb {
  d: path("M9.4 13.4v16h20v-16Zm19.04 15.1h-18.1V14.3h18.12v14.2Zm-15.58-5.07l.68.62l3.86-3.45l-3.92-3.48l-.68.6l3.24 2.88Zm4.54 1.03h6v.7h-6Z");
}

.wos7kjubk {
  fill: var(--svg-color--d9b400, #d9b400);
  d: path("M29.9 12.9v17h-21v-17Z");
}
</style><path class="fz_4iyxbo"/><path class="nq599h9lk"/><path class="wos7kjubk"/><path class="oupsbk0lb"/>`,
		"fallback": "vscode-icons:folder-type-cli-opened",
	});
}

export default Component;
