import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_pmqpftd.css';
import '../../css/g/gp3x-m3xi.css';
import '../../css/g/gj5j6cbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z_pmqpftd"/><path class="gp3x-m3xi"/><path class="gj5j6cbpo"/></g>`,
		"fallback": "biskit:zoom-out-2",
	});
}

export default Component;
