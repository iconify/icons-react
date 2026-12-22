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
		"content": `<style>.mno7e43xu {
  fill: currentColor;
  d: path("M16 6v7.451a1 1 0 0 1-1.933.361c-2.71 1.581-7.342 1.584-10.067.039V16c0 .536.798 1.024 1.204 1.227C6.34 17.794 7.743 18 9 18c.638.002 1.275-.055 1.902-.169a.999.999 0 1 1 .364 1.966c-2.209.409-4.927.233-6.956-.781c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16V6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6M4 11c0 .536.798 1.024 1.204 1.227c2.068 1.033 5.524 1.033 7.592 0c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522V8.851c-2.712 1.537-7.288 1.537-10 0Zm11.707 6.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="mno7e43xu"/>`,
		"fallback": "coolicons:database-check-corner-fill-sharp",
	});
}

export default Component;
