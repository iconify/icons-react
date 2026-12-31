import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.lhmi602ww {
  fill: currentColor;
  d: path("M11 20H7a6 6 0 0 1-.74-11.955c.51-1.382 1.37-2.642 2.568-3.516a6.2 6.2 0 0 1 4.178-1.188c.728.06 1.438.252 2.096.566c2.356 1.12 3.586 3.474 3.843 5.992A1.003 1.003 0 0 1 17.957 11a5 5 0 0 0-1.867.374a5.02 5.02 0 0 0-2.625 2.501a5 5 0 0 0-.467 1.848c-.01.177-.067.349-.165.497a5 5 0 0 0-.831 2.653L12 19a1 1 0 0 1-1 1m8 2h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0Zm-2 4h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2");
}
</style><path class="lhmi602ww"/>`,
		"fallback": "coolicons:cloud-lock-corner-fill-round",
	});
}

export default Component;
