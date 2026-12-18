import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/avzl98b-s.css';
import '../../css/d/d030qj38v.css';
import '../../css/v/vnsop5_4w.css';
import '../../css/u/uodu7_brg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="avzl98b-s"/><path class="d030qj38v"/><path class="vnsop5_4w"/><path class="uodu7_brg"/></g>`,
		"fallback": "biskit:music-playlist-play",
	});
}

export default Component;
