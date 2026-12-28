import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h7dmlilsf.css';
import '../../css/q/qip509bka.css';
import '../../css/v/vt1romw-s.css';
import '../../css/i/ixvvw8pdr.css';
import '../../css/g/gsffwqpzp.css';
import '../../css/b/bu-txlbwl.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h7dmlilsf"/><path class="qip509bka"/><path class="vt1romw-s"/><path class="ixvvw8pdr"/><path class="gsffwqpzp"/><path class="bu-txlbwl"/>`,
		"fallback": "flag:za-1x1",
	});
}

export default Component;
