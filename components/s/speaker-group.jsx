import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wtyp9vbfu.css';
import '../../css/d/d4d2tcwcl.css';
import '../../css/k/ksn6rklqg.css';
import '../../css/v/vupm76kui.css';
import '../../css/v/vrns-fb-z.css';
import '../../css/w/wofd6kb-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wtyp9vbfu"/><circle class="d4d2tcwcl"/><circle class="ksn6rklqg"/><path class="vupm76kui"/><circle class="vrns-fb-z"/><circle class="wofd6kb-c"/></g>`,
		"fallback": "nodo:speaker-group",
	});
}

export default Component;
