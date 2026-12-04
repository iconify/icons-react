import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lwju5beco.css';
import '../../css/h/hdh5-55ob.css';
import '../../css/b/b6e1wzi2v.css';
import '../../css/t/tpo4a_bin.css';

const viewBox = {"width":86,"height":86,"left":7,"top":7};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="lwju5beco"/><path class="hdh5-55ob"/><circle class="b6e1wzi2v"/><circle class="tpo4a_bin"/>`,
		"fallback": "thesvg-color:tapetide-dark",
	});
}

export default Component;
