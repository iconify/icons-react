import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ylj9ssb8i.css';
import '../../css/e/ewtkoz1kq.css';
import '../../css/r/r-dqmth4j.css';
import '../../css/p/pawav6_sv.css';
import '../../css/n/n-hvdq5-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ylj9ssb8i"/><path class="ylj9ssb8i"/><path class="ewtkoz1kq"/><path class="r-dqmth4j"/><path class="pawav6_sv"/><path class="n-hvdq5-u"/></g>`,
		"fallback": "kineticons:container-duotone",
	});
}

export default Component;
