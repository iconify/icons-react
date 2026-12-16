import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m_e6k-bzj.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jgeo-vbgz.css';
import '../../css/v/vsilldbdk.css';
import '../../css/w/wu67vab_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m_e6k-bzj secondary"/><g class="dt0cm9dhy primary"><path class="jgeo-vbgz"/><path class="vsilldbdk"/><path class="wu67vab_z"/></g>`,
		"fallback": "iconaut:contrast-auto-duo",
	});
}

export default Component;
