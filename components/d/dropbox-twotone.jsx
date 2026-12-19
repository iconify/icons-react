import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/igbf59b5u.css';
import '../../css/g/g4tzwtbrm.css';
import '../../css/d/dawra4fsl.css';
import '../../css/v/vzf3xpydj.css';
import '../../css/a/a1rxj0bmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="igbf59b5u"/><path class="g4tzwtbrm"/><path class="dawra4fsl"/><path class="vzf3xpydj"/><path class="a1rxj0bmv"/></g>`,
		"fallback": "fmicon:dropbox-twotone",
	});
}

export default Component;
