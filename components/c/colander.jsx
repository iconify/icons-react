import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jex71ubdj.css';
import '../../css/s/sel4mmb1g.css';
import '../../css/y/y6rvkcbvn.css';
import '../../css/g/gexeqdtki.css';
import '../../css/h/hc4-5x_ht.css';
import '../../css/f/fb_o3cbrm.css';
import '../../css/i/iqmjsjbai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jex71ubdj"/><line x1="2.75" x2="21.25" y1="8" y2="8"/><path class="sel4mmb1g"/><circle class="y6rvkcbvn"/><circle class="gexeqdtki"/><circle class="hc4-5x_ht"/><circle class="fb_o3cbrm"/><circle class="iqmjsjbai"/></g>`,
		"fallback": "nodo:colander",
	});
}

export default Component;
