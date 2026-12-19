import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/br1-_bbeu.css';
import '../../css/t/tk1fo6bip.css';
import '../../css/m/mydt7cn4c.css';
import '../../css/g/gjl19fbpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="br1-_bbeu"/><path class="tk1fo6bip"/><path class="mydt7cn4c"/><path class="gjl19fbpb"/></g>`,
		"fallback": "fmicon:gallery-favorite",
	});
}

export default Component;
