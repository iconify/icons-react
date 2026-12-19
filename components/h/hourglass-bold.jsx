import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/z/zfhvl7bwy.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fq64fbbco.css';
import '../../css/n/n7s-nrogk.css';
import '../../css/c/clzk-178l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGiYzhyc6e" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="zfhvl7bwy"/></mask><g class="ft5dv1b6b"><g mask="url(#SVGiYzhyc6e)"><path class="fq64fbbco"/></g><path class="n7s-nrogk"/><path class="clzk-178l"/></g>`,
		"fallback": "fmicon:hourglass-bold",
	});
}

export default Component;
