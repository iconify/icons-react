import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kof7cbc3v.css';
import '../../css/i/id5zqsbzk.css';
import '../../css/f/fqen3cb4s.css';
import '../../css/m/mvu9pobrf.css';
import '../../css/f/frmvewkfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kof7cbc3v"/><path class="id5zqsbzk"/><path class="fqen3cb4s"/><path class="mvu9pobrf"/><path class="frmvewkfm"/></g>`,
		"fallback": "biskit:air-conditioner",
	});
}

export default Component;
