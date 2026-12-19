import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bs7v_0w3j.css';
import '../../css/d/d9sq49bie.css';
import '../../css/c/clb76ac1b.css';
import '../../css/o/olu2wqbtj.css';
import '../../css/k/kguzoobxa.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bs7v_0w3j"/><path class="d9sq49bie"/><path class="clb76ac1b"/><path class="olu2wqbtj"/><path class="kguzoobxa"/>`,
		"fallback": "devicon:projectidx",
	});
}

export default Component;
