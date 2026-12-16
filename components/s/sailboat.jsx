import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/o/orevkgbbl.css';
import '../../css/w/wxivrrbme.css';
import '../../css/c/c7tfmhbgo.css';
import '../../css/m/mo-9-6xpz.css';
import '../../css/e/endbuobor.css';
import '../../css/n/n9pbfwb0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="orevkgbbl wm-shadow"/><path class="wm-shadow wxivrrbme"/><path class="c7tfmhbgo"/><path class="mo-9-6xpz"/><path class="endbuobor"/><path class="n9pbfwb0o"/></g>`,
		"fallback": "withicons-brutal:sailboat",
	});
}

export default Component;
