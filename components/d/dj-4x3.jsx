import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ukbt1ybyb.css';
import '../../css/n/nm5frk88e.css';
import '../../css/r/r3jo9bbwe.css';
import '../../css/p/pyfh-ogti.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ukbt1ybyb"/><path class="nm5frk88e"/><path class="r3jo9bbwe"/><path class="pyfh-ogti"/>`,
		"fallback": "flag:dj-4x3",
	});
}

export default Component;
