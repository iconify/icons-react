import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":12,"height":12};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.xsx_cbcsw {
  fill: currentColor;
  d: path("M6.5 5a2.5 2.5 0 0 1 2.45 2H9a2 2 0 0 1 0 4H4a2 2 0 1 1 0-4h.05A2.5 2.5 0 0 1 6.5 5m0 1A1.5 1.5 0 0 0 5 7.5a.5.5 0 0 1-.5.5H4a1 1 0 0 0 0 2h5a1 1 0 1 0 0-2h-.5a.5.5 0 0 1-.5-.5A1.5 1.5 0 0 0 6.5 6m-5.387.361c.243-.1.518.047.62.29c.1.242.008.533-.235.633l-.506.21A.5.5 0 0 1 .61 6.57zM4.5 3c.817 0 1.54.394 1.996 1c-.428 0-.838.079-1.217.22a1.5 1.5 0 0 0-2.14 1.91a3 3 0 0 0-.896.441A2.5 2.5 0 0 1 4.5 3m-4.161.78a.5.5 0 0 1 .653-.271l.504.209c.243.1.336.391.235.634c-.1.242-.374.39-.617.29l-.505-.21a.5.5 0 0 1-.27-.653m2.433-2.435a.5.5 0 0 1 .654.27l.207.501c.1.242-.046.516-.288.617c-.243.102-.535.008-.636-.235l-.207-.5a.5.5 0 0 1 .27-.653m2.794.27a.5.5 0 0 1 .924.382l-.207.498c-.1.242-.391.336-.634.235c-.242-.1-.39-.376-.289-.619z");
}
</style><path class="xsx_cbcsw"/>`,
		"fallback": "fluent:weather-partly-cloudy-day-12-regular",
	});
}

export default Component;
