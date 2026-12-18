import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/w/w3dav8-9u.css';
import '../../css/b/be6ztzb5i.css';
import '../../css/l/l07ewnbem.css';
import '../../css/t/tzccyxirb.css';
import '../../css/p/p3v13kjfe.css';
import '../../css/i/ivixgkczl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="w3dav8-9u"/><path class="be6ztzb5i"/><path class="l07ewnbem"/><path class="tzccyxirb"/><path class="p3v13kjfe"/><path class="ivixgkczl"/></g>`,
		"fallback": "biskit:handheld-console",
	});
}

export default Component;
