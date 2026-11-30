import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/g/gi3fw0b6w.css';
import '../../css/n/n47iu13rn.css';
import '../../css/c/cky5l9b0i.css';
import '../../css/z/zkvn0mose.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGiw1Mcebo" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="gi3fw0b6w"/></mask></defs><g mask="url(#SVGiw1Mcebo)"><path class="n47iu13rn"/></g><path class="cky5l9b0i"/><path class="zkvn0mose"/></g>`,
		"fallback": "kubai-duotone:charger",
	});
}

export default Component;
