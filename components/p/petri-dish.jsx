import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-h9-dbpo.css';
import '../../css/o/o5990ikpe.css';
import '../../css/f/f5rs8pbpq.css';
import '../../css/g/g3jbawsdj.css';
import '../../css/l/lgcwqzuid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j-h9-dbpo"/><path class="o5990ikpe"/><path class="f5rs8pbpq"/><path class="g3jbawsdj"/><path class="lgcwqzuid"/></g>`,
		"fallback": "kubai-line:petri-dish",
	});
}

export default Component;
