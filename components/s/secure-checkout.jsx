import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zn5kni54f.css';
import '../../css/p/pxch3kb2s.css';
import '../../css/n/no56ixb2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zn5kni54f"/><rect class="pxch3kb2s"/><path class="no56ixb2g"/></g>`,
		"fallback": "siunta:secure-checkout",
	});
}

export default Component;
