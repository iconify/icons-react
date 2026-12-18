import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/feo0iu1bl.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/m/mvawa_bgi.css';
import '../../css/j/jcf5yeb3a.css';
import '../../css/e/e9onpxb4g.css';
import '../../css/e/e3kb2piat.css';
import '../../css/b/b5-ziqb9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="feo0iu1bl"/><path class="s7ohnhblw"/><path class="mvawa_bgi"/><path class="jcf5yeb3a"/><path class="e9onpxb4g"/><path class="e3kb2piat"/><path class="b5-ziqb9z"/></g>`,
		"fallback": "biskit:card-download",
	});
}

export default Component;
