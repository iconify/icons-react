import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nowjydbmh.css';
import '../../css/w/wzb-jhb3z.css';
import '../../css/u/u163qbcte.css';
import '../../css/m/mzhonbc1w.css';
import '../../css/j/jl3h66bgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nowjydbmh"/><path class="wzb-jhb3z"/><path class="u163qbcte"/><path class="mzhonbc1w"/><path class="jl3h66bgi"/></g>`,
		"fallback": "biskit:rotate-3d",
	});
}

export default Component;
