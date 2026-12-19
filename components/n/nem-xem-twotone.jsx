import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/f/fk9ji2bdv.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/m/mnb9uhb3j.css';
import '../../css/m/mtn5qzbxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="fk9ji2bdv"/><g class="q6jngzbaq"><path class="mnb9uhb3j"/><path class="mtn5qzbxa"/></g></g>`,
		"fallback": "fmicon:nem-xem-twotone",
	});
}

export default Component;
