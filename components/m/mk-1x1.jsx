import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yapliwlbi.css';
import '../../css/g/g96s9hbot.css';
import '../../css/q/q3-pyrbyz.css';
import '../../css/n/n7a_-6buc.css';
import '../../css/i/ijj2-ikoq.css';
import '../../css/q/qetptce2d.css';
import '../../css/m/mku189b4i.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yapliwlbi"/><path class="g96s9hbot"/><path class="q3-pyrbyz"/><path class="n7a_-6buc"/><path class="ijj2-ikoq"/><path class="qetptce2d"/><circle class="mku189b4i"/>`,
		"fallback": "flag:mk-1x1",
	});
}

export default Component;
