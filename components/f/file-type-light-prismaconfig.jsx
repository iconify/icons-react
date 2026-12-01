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
		"content": `<style>.diaom18iy {
  fill: var(--svg-color--99b8c4, #99b8c4);
  d: path("m26.74 27.62l.35-.35c1.67.05 1.7 0 1.76-.18l.46-1.11l.03-.1l-.03-.1c-.02-.05-.08-.2-1.12-1.18v-.52c1.2-1.16 1.17-1.22 1.1-1.39l-.45-1.12c-.07-.17-.1-.24-1.74-.2l-.36-.35a8 8 0 0 0-.06-1.64l-.05-.1l-1.18-.53c-.18-.08-.24-.1-1.36 1.12l-.5-.01c-1.16-1.23-1.21-1.21-1.39-1.14l-1.1.45c-.17.07-.23.1-.17 1.77l-.35.35c-1.67-.05-1.68 0-1.76.18l-.46 1.1l-.03.11l.03.1c.02.04.08.19 1.12 1.18v.52c-1.2 1.15-1.17 1.21-1.1 1.38l.45 1.13c.07.17.1.23 1.74.19l.36.37a8 8 0 0 0 .06 1.64l.04.1l1.2.52c.17.08.23.1 1.35-1.11h.5c1.16 1.24 1.22 1.21 1.39 1.14l1.1-.44c.17-.08.23-.1.16-1.78M22 25.02a1.98 1.98 0 1 1 2.59 1.13A2 2 0 0 1 22 25.02");
}

.up2awvbbo {
  fill: var(--svg-color--0c344b, #0c344b);
  fill-rule: evenodd;
  d: path("M24.93 24.09L12.6 27.76a.52.52 0 0 1-.66-.6l4.4-21.27a.43.43 0 0 1 .8-.09l8.16 17.47a.6.6 0 0 1-.37.82m2.11-.87L17.6 3a1.5 1.5 0 0 0-1.3-.87a1.5 1.5 0 0 0-1.38.72L4.68 19.58a1.6 1.6 0 0 0 .02 1.68l5 7.82a1.6 1.6 0 0 0 1.82.67l14.53-4.33a1.58 1.58 0 0 0 1-2.2Z");
}
</style><path class="up2awvbbo"/><path class="diaom18iy"/>`,
		"fallback": "vscode-icons:file-type-light-prismaconfig",
	});
}

export default Component;
