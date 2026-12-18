import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skt8xiv2c.css';
import '../../css/z/z9ym2obho.css';
import '../../css/u/uksx14bhq.css';
import '../../css/q/qlwg0ojds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="skt8xiv2c"/><line x1="7.75" x2="11" y1="7.25" y2="7.25"/><circle class="z9ym2obho"/><circle class="uksx14bhq"/><line x1="11" x2="16.25" y1="12" y2="12"/><circle class="qlwg0ojds"/><line x1="11" x2="14" y1="16" y2="16"/></g>`,
		"fallback": "nodo:exam",
	});
}

export default Component;
