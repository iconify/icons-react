import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cn2gbacjf.css';
import '../../css/q/quua2my5o.css';
import '../../css/t/t22ejlh4j.css';
import '../../css/p/pa4pe8b0a.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGiexPuPse" clipPathUnits="userSpaceOnUse"><path class="cn2gbacjf"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="quua2my5o"/><g clip-path="url(#SVGiexPuPse)" transform="translate(-.664 -.664)scale(1.083)"><path class="t22ejlh4j"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="pa4pe8b0a"/></g>`,
		"fallback": "kubai-duotone:pencil",
	});
}

export default Component;
