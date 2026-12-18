import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sdg34ub-e.css';
import '../../css/c/cfemz2blx.css';
import '../../css/i/ivxoi8bnw.css';
import '../../css/v/vbsnh8z0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sdg34ub-e"><path class="cfemz2blx"/><path class="ivxoi8bnw"/><path class="vbsnh8z0h"/></g>`,
		"fallback": "biskit:cloud",
	});
}

export default Component;
