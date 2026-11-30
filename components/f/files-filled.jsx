import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xnbj4vbzj.css';
import '../../css/r/r-_p9u3nj.css';
import '../../css/f/fd3x0mbey.css';
import '../../css/p/p5h_vlb0m.css';
import '../../css/x/x8qfcsdsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xnbj4vbzj"/><path class="r-_p9u3nj"/><path class="fd3x0mbey"/><path class="p5h_vlb0m"/><path class="x8qfcsdsp"/></g>`,
		"fallback": "kineticons:files-filled",
	});
}

export default Component;
