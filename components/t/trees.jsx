import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/p74iy4w9j.css';
import '../../css/l/ljcor6yas.css';
import '../../css/x/x7hiddmum.css';
import '../../css/y/yg3ja1boe.css';
import '../../css/x/x3t2n3bxq.css';
import '../../css/g/g2plf6_0a.css';
import '../../css/b/b__zw7boh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="p74iy4w9j"/><path class="ljcor6yas"/><path class="x7hiddmum"/><path class="yg3ja1boe"/><path class="x3t2n3bxq"/><path class="g2plf6_0a"/><path class="b__zw7boh"/></g>`,
		"fallback": "matita:trees",
	});
}

export default Component;
