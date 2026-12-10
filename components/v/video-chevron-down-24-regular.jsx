import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.oohy5obcd {
  fill: currentColor;
  d: path("M5.5 13a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m3.354 4.147a.5.5 0 0 0-.708 0L5.5 19.793l-2.646-2.646a.5.5 0 1 0-.708.707l3 3a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0 0-.707M12.75 5A3.25 3.25 0 0 1 16 8.25v.312l3.258-2.25c1.16-.801 2.744.03 2.744 1.44v8.495c0 1.41-1.583 2.242-2.744 1.44L16 15.438v.313A3.25 3.25 0 0 1 12.75 19h-.771q.02-.248.021-.5q-.001-.51-.077-1h.827a1.75 1.75 0 0 0 1.75-1.75v-7.5a1.75 1.75 0 0 0-1.75-1.75h-7.5A1.75 1.75 0 0 0 3.5 8.25v4.065a6.5 6.5 0 0 0-1.5.71V8.25A3.25 3.25 0 0 1 5.25 5zm7.752 2.752a.25.25 0 0 0-.393-.206L16 10.384v3.231l4.11 2.838a.25.25 0 0 0 .392-.206z");
}
</style><path class="oohy5obcd"/>`,
		"fallback": "fluent:video-chevron-down-24-regular",
	});
}

export default Component;
