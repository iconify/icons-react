import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qyjzz3b2q.css';
import '../../css/b/b1x34suan.css';
import '../../css/g/g5an__15g.css';
import '../../css/h/hugl6ccio.css';
import '../../css/s/svc6dhbsq.css';
import '../../css/h/h91egrf-f.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qyjzz3b2q"/><path class="b1x34suan"/><g class="g5an__15g"><path class="hugl6ccio"/><path class="svc6dhbsq"/></g><path class="h91egrf-f"/>`,
		"fallback": "flag:ao-4x3",
	});
}

export default Component;
