import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b450hmbhu.css';
import '../../css/i/igkouz9xx.css';
import '../../css/t/t8xvj7p_g.css';
import '../../css/g/gp3x-m3xi.css';
import '../../css/x/xle4slbkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b450hmbhu"/><path class="igkouz9xx"/><path class="t8xvj7p_g"/><path class="gp3x-m3xi"/><path class="xle4slbkm"/></g>`,
		"fallback": "biskit:coin",
	});
}

export default Component;
