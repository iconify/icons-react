import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zue28wj4a.css';
import '../../css/i/i6402_bbv.css';
import '../../css/i/i62jmbccv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k zue28wj4a"/><path class="i6402_bbv wm-k"/><path class="i62jmbccv wm-k"/>`,
		"fallback": "withicons-bauhaus:hand-grab",
	});
}

export default Component;
