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
		"content": `<style>.hfysa4bzi {
  fill: var(--svg-color--74aadb, #74aadb);
  fill-rule: evenodd;
  d: path("M14.98 15.22V2.12a13.9 13.9 0 0 0-12.86 13.1Zm1.74 0h13.1a13.9 13.9 0 0 0-13.1-13.1zm-1.74 1.74H2.14a13.84 13.84 0 0 0 12.82 12.8v-12.8zm1.74 0V29.8a13.84 13.84 0 0 0 13.07-12.83z");
}

.rho6j_bou {
  fill: var(--svg-color--99b8c4, #99b8c4);
  d: path("m25.8 27.6l.36-.36c1.67.05 1.68 0 1.76-.18l.46-1.1l.04-.11l-.04-.1c-.02-.04-.08-.2-1.12-1.19v-.51c1.2-1.15 1.18-1.2 1.1-1.39l-.45-1.11c-.07-.17-.1-.24-1.75-.2l-.35-.36a8 8 0 0 0-.06-1.64l-.04-.1l-1.19-.52c-.18-.08-.23-.11-1.36 1.1h-.5c-1.15-1.23-1.21-1.21-1.38-1.14l-1.1.45c-.19.07-.25.1-.18 1.77l-.35.35c-1.66-.05-1.68 0-1.76.18l-.46 1.1l-.04.11l.04.1c.02.04.08.19 1.12 1.19v.51c-1.19 1.16-1.17 1.22-1.1 1.39l.46 1.12c.07.17.1.23 1.74.2l.35.37a8 8 0 0 0 .06 1.63l.04.1l1.2.52c.18.08.24.1 1.35-1.11h.5c1.16 1.24 1.22 1.21 1.38 1.14l1.11-.44c.18-.07.24-.1.17-1.78m-4.74-2.6a1.98 1.98 0 1 1 2.6 1.12a2 2 0 0 1-2.6-1.12");
}
</style><path clip-rule="evenodd" class="hfysa4bzi"/><path class="rho6j_bou"/>`,
		"fallback": "vscode-icons:file-type-quartoconfig",
	});
}

export default Component;
