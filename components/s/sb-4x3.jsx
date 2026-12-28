import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fk4f8qrsj.css';
import '../../css/i/i7yqbq45x.css';
import '../../css/f/f-ov2hbtp.css';
import '../../css/p/pezhyf68m.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fk4f8qrsj"/><path class="i7yqbq45x"/><path class="f-ov2hbtp"/><path class="pezhyf68m"/>`,
		"fallback": "flag:sb-4x3",
	});
}

export default Component;
