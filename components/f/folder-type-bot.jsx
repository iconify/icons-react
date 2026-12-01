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
		"content": `<style>.ckyi3tbzl {
  fill: var(--svg-color--444242, #444242);
  d: path("M22.5 16.3h3.3v2.2h-3.3zm-5.8 0H20v2.2h-3.3zm.2 4.5h8.9v1.9h-8.9z");
}

.g7bd2lbcz {
  fill: var(--svg-color--55004c, #55004c);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.k8z33yjao {
  fill: var(--svg-color--727176, #727176);
  d: path("M12.7 16.3h1.5v3.2h-1.5zm8-4.7h1.6v1.8h-1.6zm7.7 4.7h1.5v3.2h-1.5zm-9 9.3h3.4v1.9h-3.4z");
}

.y48paq28a {
  fill: var(--svg-color--aeadb3, #aeadb3);
  d: path("M13 11h.4v5.6H13zm16.2 0h.4v5.6h-.4z");
}

.y4fmw37ky {
  fill: var(--svg-color--aeadb3, #aeadb3);
  d: path("M14.3 13.4h14.1v12.2H14.3z");
}
</style><path class="g7bd2lbcz"/><path class="y4fmw37ky"/><path class="ckyi3tbzl"/><path class="k8z33yjao"/><path class="y48paq28a"/>`,
		"fallback": "vscode-icons:folder-type-bot",
	});
}

export default Component;
