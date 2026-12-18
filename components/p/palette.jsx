import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/o/od989bb4q.css';
import '../../css/k/k0su6ebjj.css';
import '../../css/k/k4zzse9qp.css';
import '../../css/l/lx91-tiqj.css';
import '../../css/o/o-gcfdb3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="od989bb4q"/><path class="k0su6ebjj"/><path class="k4zzse9qp"/><path class="lx91-tiqj"/><path class="o-gcfdb3x"/></g>`,
		"fallback": "biskit:palette",
	});
}

export default Component;
