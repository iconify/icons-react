import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/avzl98b-s.css';
import '../../css/d/d030qj38v.css';
import '../../css/c/cx0m0gbgo.css';
import '../../css/v/vnsop5_4w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="avzl98b-s"/><path class="d030qj38v"/><path class="cx0m0gbgo"/><path class="vnsop5_4w"/></g>`,
		"fallback": "biskit:music-folder",
	});
}

export default Component;
