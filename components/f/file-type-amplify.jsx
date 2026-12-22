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
		"content": `<style>.d2kvgvbvc {
  fill-rule: evenodd;
}

.p07n8pbwu {
  fill: var(--svg-color--fff, #fff);
  d: path("m22.32 23l-7-13.3h2l7 13.3zM17.84 9.19a.4.4 0 0 0-.3-.19h-2.8a.35.35 0 0 0-.32.51l7.38 14q.1.19.3.19h2.8a.35.35 0 0 0 .31-.51zM17.97 23L12.9 12.87l.96-1.72L19.97 23zm-3.79-12.75a.4.4 0 0 0-.3-.19a.4.4 0 0 0-.31.18L12.2 12.7a.4.4 0 0 0 0 .33l5.24 10.49q.1.19.31.19h2.8a.35.35 0 0 0 .31-.51zM7.15 23l4.55-8.1l.75 1.45l-2.58 4.76a.35.35 0 0 0 .3.52h4.91l.7 1.37zm8.46-1.88a.4.4 0 0 0-.31-.2h-4.53l2.39-4.4a.4.4 0 0 0 0-.33L12.02 14a.4.4 0 0 0-.3-.19a.4.4 0 0 0-.31.18l-5.17 9.19a.35.35 0 0 0 .31.52h9.8q.19 0 .3-.17q.1-.16.01-.34z");
}

.y2ptnep4z {
  fill: var(--svg-color--dd344c, #dd344c);
  d: path("M2 2h28v28H2z");
}
</style><g class="d2kvgvbvc"><path class="y2ptnep4z"/><path class="p07n8pbwu"/></g>`,
		"fallback": "vscode-icons:file-type-amplify",
	});
}

export default Component;
