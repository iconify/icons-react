import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kk1m1lwlp.css';
import '../../css/v/va5sox33o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kk1m1lwlp"/><path class="va5sox33o"/>`,
		"fallback": "lucide-extended:cloud-upload-filled",
	});
}

export default Component;
