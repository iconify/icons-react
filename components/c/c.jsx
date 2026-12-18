import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ox8uisbsn.css';
import '../../css/k/kjmu-8fco.css';
import '../../css/e/ekgdajb4i.css';
import '../../css/g/gyabhcxbi.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ox8uisbsn"/><path class="kjmu-8fco"/><path class="ekgdajb4i"/><path class="gyabhcxbi"/>`,
		"fallback": "devicon:c",
	});
}

export default Component;
