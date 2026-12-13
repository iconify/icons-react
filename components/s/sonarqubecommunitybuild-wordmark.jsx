import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s2nmoi5cw.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s2nmoi5cw"/>`,
		"fallback": "devicon-plain:sonarqubecommunitybuild-wordmark",
	});
}

export default Component;
