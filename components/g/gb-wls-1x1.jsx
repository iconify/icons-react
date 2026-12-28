import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n6amt_bag.css';
import '../../css/q/qndo5pb1f.css';
import '../../css/y/y03fyccpv.css';
import '../../css/t/ttzq18bwt.css';
import '../../css/e/ebzc6hgzr.css';
import '../../css/c/c-46i37-a.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n6amt_bag"/><path class="qndo5pb1f"/><g class="y03fyccpv"><path transform="matrix(1.05374 0 0 1 -11 7)" class="ttzq18bwt"/><path transform="matrix(1.05374 0 0 1 -11 7)" class="ebzc6hgzr"/><path transform="matrix(1.05374 0 0 1 -11 7)" class="c-46i37-a"/></g>`,
		"fallback": "flag:gb-wls-1x1",
	});
}

export default Component;
