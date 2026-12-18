import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fju2k2-gt.css';
import '../../css/p/pzrde-k3g.css';
import '../../css/k/kk46jdb9b.css';
import '../../css/n/n2fe_2twb.css';
import '../../css/j/jsy-xcody.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fju2k2-gt"/><path class="pzrde-k3g"/><path class="kk46jdb9b"/><path class="n2fe_2twb"/><path class="jsy-xcody"/></g>`,
		"fallback": "biskit:road",
	});
}

export default Component;
