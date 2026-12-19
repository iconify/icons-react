import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/b/bzrqyubzy.css';
import '../../css/d/diu2gx4cf.css';
import '../../css/w/wpj35z48c.css';
import '../../css/v/vvno8kzyb.css';
import '../../css/m/m27fmxbja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="bzrqyubzy"/><path class="diu2gx4cf"/><path class="wpj35z48c"/><path class="vvno8kzyb"/><path class="m27fmxbja"/></g>`,
		"fallback": "fmicon:folder-connection",
	});
}

export default Component;
