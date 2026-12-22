import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/zrx81obpe.css';
import '../../css/d/d6tdjh8fq.css';
import '../../css/u/uow2aybks.css';
import '../../css/n/n6reg6jzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="zrx81obpe"/><path class="d6tdjh8fq"/><path class="uow2aybks"/><path class="n6reg6jzd"/></g>`,
		"fallback": "matita:droplets",
	});
}

export default Component;
