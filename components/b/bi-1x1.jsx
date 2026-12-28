import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ovfmrybew.css';
import '../../css/w/wqnbhnvgz.css';
import '../../css/p/pu9-4sbeo.css';
import '../../css/h/hd12xi9nq.css';
import '../../css/g/gffv36b3q.css';
import '../../css/i/iorjzyoth.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ovfmrybew"/><path class="wqnbhnvgz"/><path class="pu9-4sbeo"/><path class="hd12xi9nq"/><circle class="gffv36b3q"/><path class="iorjzyoth"/>`,
		"fallback": "flag:bi-1x1",
	});
}

export default Component;
