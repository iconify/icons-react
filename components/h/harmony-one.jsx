import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/u/uwh_9acrr.css';
import '../../css/d/d522cgbqn.css';
import '../../css/g/go7kztb_w.css';
import '../../css/f/fumxh50rl.css';
import '../../css/o/oz0n_cdyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="uwh_9acrr"/><path class="d522cgbqn"/><path class="go7kztb_w"/><path class="fumxh50rl"/><path class="oz0n_cdyg"/></g>`,
		"fallback": "fmicon:harmony-one",
	});
}

export default Component;
