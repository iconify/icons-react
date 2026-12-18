import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yo30h1lfo.css';
import '../../css/s/soxx13tls.css';
import '../../css/v/vupgvxbhk.css';
import '../../css/n/n54b6cb0r.css';
import '../../css/k/kl2w6jbhe.css';
import '../../css/u/uwisxvboe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yo30h1lfo"/><path class="soxx13tls"/><path class="vupgvxbhk"/><path class="n54b6cb0r"/><path class="kl2w6jbhe"/><path class="uwisxvboe"/></g>`,
		"fallback": "biskit:text-size",
	});
}

export default Component;
