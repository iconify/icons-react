import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v-uztsbpi.css';
import '../../css/m/mgixbwgrt.css';
import '../../css/w/wkh5xxb1v.css';
import '../../css/a/ab875pbeu.css';
import '../../css/v/v9kczybuy.css';
import '../../css/w/w7fscxbeb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v-uztsbpi wm-a"/><path class="mgixbwgrt wm-a"/><path class="wkh5xxb1v wm-a"/><path class="ab875pbeu wm-a"/><path class="v9kczybuy wm-k"/><path class="w7fscxbeb wm-k"/>`,
		"fallback": "withicons-bauhaus:mithai-box",
	});
}

export default Component;
