import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/legjkilho.css';
import '../../css/d/d79ru3bml.css';
import '../../css/h/heh95ab7x.css';
import '../../css/m/me0wbo9yd.css';
import '../../css/y/y1-rrbp5t.css';
import '../../css/j/jtw9lw42j.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="legjkilho"/><path class="d79ru3bml"/><path class="heh95ab7x"/><path class="me0wbo9yd"/><path class="y1-rrbp5t"/><path class="jtw9lw42j"/>`,
		"fallback": "flag:cv-1x1",
	});
}

export default Component;
